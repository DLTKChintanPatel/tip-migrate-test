import angular from 'angular';
let splitter = angular.module('bgDirectives', [])
.directive('bgSplitter', function() {
  return {
    restrict: 'E',
    replace: true,
    transclude: true,
    scope: {
      orientation: '@',
      minHeight: '=',
      id: '@'
    },      
    template: '<div class="split-panes {{orientation}}" ng-transclude></div>',
    controller: ['$scope', function ($scope) {
      $scope.panes = [];
      this.addPane = function(pane){
        if ($scope.panes.length > 1) 
          throw 'splitters can only have two panes';
        pane.elem[0].setAttribute("id", $scope.id + "_" + "pane" + "_" + $scope.panes.length);
        $scope.panes.push(pane);
        return $scope.panes.length;
      };
    }],
    link: function(scope, element, attrs) {
      if(scope.minHeight)
        element.css('height', scope.minHeight + "px");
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
        if(previousWidth) {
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
  };
})
.directive('bgPane', function () {
  return {
    restrict: 'E',
    require: '^bgSplitter',
    replace: true,
    transclude: true,
    scope: {
      minSize: '='
    },
    template: '<div class="split-pane{{index}}" ng-transclude></div>',
    link: function(scope, element, attrs, bgSplitterCtrl) {
      scope.elem = element;
      scope.index = bgSplitterCtrl.addPane(scope);
    }
  };
});

export function hideLeftPane(splitterGenericName){
let leftPane = angular.element(document.getElementById(splitterGenericName + "_pane_0"));
let rightPane = angular.element(document.getElementById(splitterGenericName + "_pane_1"));
let splitHandler = angular.element(document.getElementById(splitterGenericName + "_split_handler"));
leftPane.css("width", "0");
splitHandler.css("width", "0");
rightPane.css("left", "0");
rightPane.css("right", "0");
}

export function showLeftPane(splitterGenericName){
let leftPane = angular.element(document.getElementById(splitterGenericName + "_pane_0"));
let rightPane = angular.element(document.getElementById(splitterGenericName + "_pane_1"));
let splitHandler = angular.element(document.getElementById(splitterGenericName + "_split_handler"));
leftPane.css("width", "50%");
let width = leftPane[0].getBoundingClientRect().width;
splitHandler.css("left", width);
splitHandler.css("width", "10");
width += 10;
rightPane.css("left", width);
rightPane.css("right", "0");
}

export default splitter;