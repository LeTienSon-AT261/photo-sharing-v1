const API_BASE_URL = "http://localhost:8081";

/**
 * fetchModel - Fetch a model from the web server.
 *
 * @param {string} url  Đường dẫn API, ví dụ "/user/list" (hoặc URL đầy đủ).
 * @returns {Promise<any>} Promise resolve ra dữ liệu JSON, reject nếu lỗi.
 */
function fetchModel(url) {
  const fullUrl = url.startsWith("http") ? url : API_BASE_URL + url;

  return fetch(fullUrl).then(async (response) => {
    if (!response.ok) {
      let message = `Request failed with status ${response.status}`;
      try {
        const body = await response.json();
        if (body && body.message) message = body.message;
      } catch (e) {
        // body không phải JSON, giữ message mặc định
      }
      throw new Error(message);
    }
    return response.json();
  });
}

export default fetchModel;
