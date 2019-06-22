'use strict'

import paneLink from './pane.link'

let paneComponent = function() {
    return {
        restrict: 'E',
        require: '^tipSplitter',
        replace: true,
        transclude: true,
        template: '<div class="split-pane{{index}}" ng-transclude></div>',
        link: paneLink,
        scope: {
            minSize: '='
        }
    }
}

export default paneComponent;