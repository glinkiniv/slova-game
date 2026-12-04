(function() {
  var reqId = 1;
  var callbacks = {};
  window.addEventListener('message', function(e) {
    var d = e.data;
    if (!d || !d.data) return;
    var id = d.data.request_id;
    if (id && callbacks[id]) {
      if (d.type && d.type.indexOf('Failed') !== -1) {
        callbacks[id].reject(d.data);
      } else {
        callbacks[id].resolve(d.data);
      }
      delete callbacks[id];
    }
  });
  window.vkBridge = {
    send: function(method, params) {
      return new Promise(function(resolve, reject) {
        var id = 'req_' + (reqId++);
        callbacks[id] = { resolve: resolve, reject: reject };
        var payload = Object.assign({}, params || {}, { request_id: id });
        try {
          window.parent.postMessage({ handler: method, params: payload, type: 'vk-connect' }, '*');
        } catch(err) {
          reject(err);
        }
      });
    }
  };
})();
