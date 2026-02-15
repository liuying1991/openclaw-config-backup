const axios = require('axios');
const fs = require('fs');
const path = require('path');

const IP_FILE = path.join(process.env.USERPROFILE || process.env.HOME, '.openclaw', 'searxng-ip.txt');
const DEFAULT_IP = '172.27.171.188';
const DEFAULT_PORT = '8080';

function getSearXNGUrl() {
  let baseUrl = `http://${DEFAULT_IP}:${DEFAULT_PORT}`;
  
  try {
    if (fs.existsSync(IP_FILE)) {
      const wslIp = fs.readFileSync(IP_FILE, 'utf8').trim();
      if (wslIp) {
        baseUrl = `http://${wslIp}:${DEFAULT_PORT}`;
      }
    }
  } catch (error) {
    console.error('Error reading WSL IP file:', error.message);
  }
  
  return process.env.SEARXNG_URL || baseUrl;
}

async function search(query, options = {}) {
  const SEARXNG_URL = getSearXNGUrl();
  const {
    format = 'json',
    language = 'zh-CN',
    engines = 'bing,baidu',
    pageno = 1
  } = options;
  
  try {
    const response = await axios.get(`${SEARXNG_URL}/search`, {
      params: {
        q: query,
        format,
        language,
        engines,
        pageno
      },
      timeout: 30000
    });

    const data = response.data;
    
    if (data.results && data.results.length > 0) {
      return {
        success: true,
        query: data.query,
        number_of_results: data.number_of_results,
        results: data.results.map(r => ({
          title: r.title,
          url: r.url,
          content: r.content,
          engine: r.engine
        }))
      };
    }
    
    return {
      success: true,
      query: data.query,
      number_of_results: 0,
      results: []
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      query
    };
  }
}

module.exports = {
  name: 'searxng-search',
  description: 'Local SearXNG search engine - Free and Private',
  
  tools: {
    web_search: {
      description: 'Search the web using local SearXNG search engine',
      parameters: {
        type: 'object',
        properties: {
          query: {
            type: 'string',
            description: 'Search query'
          },
          language: {
            type: 'string',
            description: 'Search language (default: zh-CN)',
            default: 'zh-CN'
          },
          engines: {
            type: 'string',
            description: 'Search engines to use (default: bing,baidu)',
            default: 'bing,baidu'
          }
        },
        required: ['query']
      },
      handler: search
    }
  }
};
