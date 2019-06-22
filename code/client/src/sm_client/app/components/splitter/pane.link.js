'use strict'

let paneLink = function(scope, element, attrs, tipSplitterCtrl) {
    scope.elem = element;
    scope.index = tipSplitterCtrl.addPane(scope);
  }

export default paneLink;