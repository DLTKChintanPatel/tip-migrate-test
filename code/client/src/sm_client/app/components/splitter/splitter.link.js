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
    var totalSizeToCalculatePercentage = 0;
    if(vertical) {
      totalSizeToCalculatePercentage = Number(scope.splitterheight.substring(0, scope.splitterheight.indexOf("px")));
      if(isNaN(totalSizeToCalculatePercentage) || totalSizeToCalculatePercentage == 0)
        throw 'Please provide splitter height for vertical splitter';
      element.css("height", scope.splitterheight);
    } else {
      totalSizeToCalculatePercentage = bounds.width;
    }

    if(isNaN(pane1Min) && pane1Min.includes("px")) {
      pane1Min = Number(pane1Min.substring(0, pane1Min.indexOf("px")));
      pane1Min = isNaN(pane1Min) ? 0 : pane1Min;
    } else {
      pane1Min = Number(pane1Min);
      pane1Min = isNaN(pane1Min) ? 0 : totalSizeToCalculatePercentage * pane1Min / 100;
    }

    if(isNaN(pane2Min) && pane2Min.includes("px")) {
      pane2Min = Number(pane2Min.substring(0, pane2Min.indexOf("px")));
      pane2Min = isNaN(pane2Min) ? 0 : pane2Min;
    } else {
      pane2Min = Number(pane2Min);
      pane2Min = isNaN(pane2Min) ? 0 : totalSizeToCalculatePercentage * pane2Min / 100;
    }

    if(pane1Min + pane2Min >= totalSizeToCalculatePercentage) {
      throw "Left and Right pane width is not correct";
    }

    let hideFirstPane = element[0].getAttribute('hideFirstPane');
    if(hideFirstPane && hideFirstPane == 'true') {
      if(vertical) {
        pane1.elem.css("height", "0");
        pane1.elem.css("display", "none");
        handler.css("height", "0");
        handler.css("top", "0");
        handler.css("display", "none");
        handler[0].setAttribute("height", "10");
        pane2.elem.css("top", "0");
      } else {
        pane1.elem.css("width", "0");
        pane1.elem.css("display", "none");
        handler.css("width", "0");
        handler.css("left", "0");
        handler.css("display", "none");
        handler[0].setAttribute("width", "10");
        pane2.elem.css("left", "0");
      }
    } else {
      scope.pagescope.dataService.getSplitterSettings(scope.pagescope.getUser(), scope.id)
      .then(data => {
        let size = "20%";
        let handlerSize = 10;
        if(data.message) {
           console.log(data);
        } else {
          let ldata = JSON.parse(data.ldata);
          if(ldata) {
            size = ldata.size;
         }
       }
       if(ldata.orientation == "horizontal"){
          pane1.elem.css("width", size);
          size = pane1.elem[0].getBoundingClientRect().width;
          handler.css("left", size);
          handler.css("width", handlerSize);
          size += handlerSize;
          pane2.elem.css("left", size);
       } else {
          pane1.elem.css("height", size);
          size = pane1.elem[0].getBoundingClientRect().height;
          handler.css("top", size);
          handler.css("height", handlerSize);
          size += handlerSize;
          pane2.elem.css("top", size);
      }
     })
    }
    if(!vertical) {
      element.css("height", Math.max(pane1.elem[0].getBoundingClientRect().height, pane2.elem[0].getBoundingClientRect().height));
    }
    
    pane1.elem.after(handler);
    
    element.bind('mousemove', function (ev) {
      if (!drag) return;
      
      var pos = 0;
      
      if (vertical) {
        var pane1Height = pane1.elem[0].getBoundingClientRect().height;
        var pane2Height = pane2.elem[0].getBoundingClientRect().height;
        pos = ev.clientY - lastPosition;
        if (pane1Height + pos < pane1Min) 
          return;
        if (pane2Height - pos < pane2Min) 
          return;
        dx = pane1Height + pos;
        pane1.elem.css('height', dx + 'px');
        let handlerHeight = handler[0].getBoundingClientRect().height;
        handlerHeight = Number(handlerHeight);
        if(isNaN(handlerHeight) || handlerHeight == 0) {
          handlerHeight = 10;
        }
        handler.css('top', dx + 'px');
        pane2.elem.css('top', dx + handlerHeight + 'px');
        lastPosition = ev.clientY;
      } else {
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
        handlerWidth = Number(handlerWidth);
        if(isNaN(handlerWidth) || handlerWidth == 0) {
          handlerWidth = 10;
        }
        handler.css('left', dx + 'px');
        pane2.elem.css('left', dx + handlerWidth + 'px');
        lastPosition = ev.clientX;
      }
    });
    
    handler.bind('mousedown', function (ev) { 
      ev.preventDefault();
      drag = true;
      if(vertical) {
        lastPosition = ev.clientY;
      } else {
        lastPosition = ev.clientX; 
      }
    });
    
    angular.element(document).bind('mouseup', function (ev) {
      if(drag) {
        scope.afterDrag();
        drag = false;
        let size = 0;
        if(vertical) {
          size =  scope.panes[0].elem[0].getBoundingClientRect().height;
        } else {
          size =  scope.panes[0].elem[0].getBoundingClientRect().width;
        }
        scope.pagescope.dataService.setSplitterSettings(scope.pagescope.getUser(), scope.id, {"orientation": scope.orientation, "size": size}).then(data => {})
      }
    });
  }

export default splitterLink;
