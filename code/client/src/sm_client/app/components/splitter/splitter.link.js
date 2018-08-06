'use strict'

let splitterLink = function(scope, element, attrs) {
    var id = scope.id + "_split_handler"
    var handler = angular.element('<div id="' + id + '" class="split-handler"></div>');
    id = scope.id;
    var pane1 = scope.panes[0];
    var pane2 = scope.panes[1];
    var vertical = scope.orientation == 'vertical';
    var pane1Min = pane1.minSize || 0;
    var pane2Min = pane2.minSize || 0;
    var drag = false;
    var lst_x = 0;

    if(!vertical) {
      let previousWidth = localStorage.getItem(scope.id);
      let hideLeftPane = element[0].getAttribute('hideLeftPane');
      if(hideLeftPane && hideLeftPane == 'true') {
        pane1.elem.css("width", "0");
        handler.css("width", "0");
        pane2.elem.css("left", "0");
      } else if(previousWidth) {
        pane1.elem.css("width", previousWidth);
        handler.css("left", previousWidth);
        pane2.elem.css("left", previousWidth + 10);
      }
    }
    
    pane1.elem.after(handler);
    
    element.bind('mousemove', function (ev) {
      if (!drag) return;
      
      var bounds = element[0].getBoundingClientRect();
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
        pos = ev.clientX - lst_x;
        if(pane1Width + pos < pane1Min)
          return;
        if(pane2Width - pos < pane2Min)
          return;
        var dx = pane1Width + pos;
        pane1.elem.css('width', dx + 'px');
        localStorage.setItem(id, dx + '');
        handler.css('left', dx + 'px');
        pane2.elem.css('left', dx + 10 + 'px');
        dx = totalWidth - dx - 10;
        pane2.elem.css('right', '0');
        lst_x = ev.clientX;
      }
    });

    handler.bind('mousedown', function (ev) { 
      ev.preventDefault();
      drag = true;
      lst_x = ev.clientX; 
    });

    angular.element(document).bind('mouseup', function (ev) {
      drag = false;
    });
  }

export default splitterLink;