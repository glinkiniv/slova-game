window.vkBridge = {
  send: function(method, params) {
    try { window.parent.postMessage({ handler: method, params: params || {}, type: 'vk-connect' }, '*'); } catch(e) {}
    return Promise.resolve({ result: true });
  }
};
