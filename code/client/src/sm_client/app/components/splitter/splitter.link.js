'use strict'

let splitterLink = function(scope, element, attrs) {
    var id = scope.id + "_split_handler"
    var handler = angular.element('<div id="' + id + '" class="split-handler"></div>');
    id = scope.id;
    var bounds = element[0].getBoundingClientRect();
    var pane1 = scope.panes[0];
    var pane2 = scope.panes[1];
    var vertical = scope.orientation == 'vertical';
    var pane1Min = pane1.minSize || 0;
    var pane2Min = pane2.minSize || 0;
    var dx = 0;
    var drag = false;
    var lastPosition = 0;

    if(isNaN(pane1Min) && pane1Min.includes("px")) {
      pane1Min = Number(pane1Min.substring(0, pane1Min.indexOf("px")));
      pane1Min = isNaN(pane1Min) ? 0 : pane1Min;
    } else {
      pane1Min = Number(pane1Min);
      pane1Min = isNaN(pane1Min) ? 0 : bounds.width * pane1Min / 100;
    }

    if(isNaN(pane2Min) && pane2Min.includes("px")) {
      pane2Min = Number(pane2Min.substring(0, pane2Min.indexOf("px")));
      pane2Min = isNaN(pane2Min) ? 0 : pane2Min;
    } else {
      pane2Min = Number(pane2Min);
      pane2Min = isNaN(pane2Min) ? 0 : bounds.width * pane2Min / 100;
    }

    if(pane1Min + pane2Min >= bounds.width) {
      alert("Left and Right pane width is not correct");
    }

    if(!vertical) {
      let hideFirstPane = element[0].getAttribute('hideFirstPane');
      if(hideFirstPane && hideFirstPane == 'true') {
        pane1.elem.css("width", "0");
        pane1.elem.css("display", "none");
        handler.css("width", "0");
        handler.css("display", "none");
        handler[0].setAttribute("width", "10");
        pane2.elem.css("left", "0");
      } else {
        scope.pagescope.dataService.getSplitterSettings(scope.pagescope.getUser(), scope.id)
        .then(data => {
          let width = "50%";
          if(data.message) {
            console.log(data);
          } else {
            let ldata = JSON.parse(data.ldata);
            if(ldata) {
              if(ldata.orientation == "horizontal"){
                width = ldata.size;
                  pane1.elem.css("width", width);
                  width = pane1.elem[0].getBoundingClientRect().width;
                  handler.css("left", width);
                  let handlerWidth = 10;
                  handler.css("width", handlerWidth);
                  width += handlerWidth;
                  pane2.elem.css("left", width);
              }
            }
          }
        })
      }
      element.css("height", Math.max(pane1.elem[0].getBoundingClientRect().height, pane2.elem[0].getBoundingClientRect().height));
    }
    
    pane1.elem.after(handler);
    
    element.bind('mousemove', function (ev) {
      if (!drag) return;
      
      var pos = 0;
      
      if (vertical) {

        var height = bounds.bottom - bounds.top;
        pos = ev.clientY - bounds.top;

        if (pos < pane1Min) return;
        if (height - pos < pane2Min) return;

        handler.css('top', pos + 'px');
        pane1.elem.css('height', pos + 'px');
        pane2.elem.css('top', pos + 'px');
  
      } else {

        var totalWidth = bounds.right - bounds.left;
        var pane1Width = pane1.elem[0].getBoundingClientRect().width;
        var pane2Width = pane2.elem[0].getBoundingClientRect().width;
        pos = ev.clientX - lastPosition;
        if(pane1Width + pos < pane1Min)
          return;
        if(pane2Width - pos < pane2Min)
          return;
        dx = pane1Width + pos;
        pane1.elem.css('width', dx + 'px');
        let handlerWidth = handler[0].getBoundingClientRect().width;
        handler.css('left', dx + 'px');
        pane2.elem.css('left', dx + handlerWidth + 'px');
        lastPosition = ev.clientX;
      }
    });
    
    handler.bind('mousedown', function (ev) { 
      ev.preventDefault();
      drag = true;
      lastPosition = ev.clientX; 
    });
    
    angular.element(document).bind('mouseup', function (ev) {
      if(drag) {
        scope.afterDrag();
        drag = false;
        scope.pagescope.dataService.setSplitterSettings(scope.pagescope.getUser(), scope.id, {"orientation": scope.orientation, "size": scope.panes[0].elem[0].getBoundingClientRect().width}).then(data => {})
      }
    });
  }

export default splitterLink;
