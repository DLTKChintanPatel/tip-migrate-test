'use strict'

import splitterController from './splitter.controller';
import spiltterLink from './splitter.link';

let splitterComponent = function() {
    return {
        restrict: 'E',
        replace: true,
        transclude: true,
        template: '<div class="split-panes {{orientation}}" ng-transclude></div>',
        controller: splitterController,
        link: spiltterLink,
        scope: {
            orientation: '@',
            id: '@',
            afterDrag: '&',
            pagescope: '=',
            splitterheight: '@'
        }      
    }
}

export default splitterComponent;