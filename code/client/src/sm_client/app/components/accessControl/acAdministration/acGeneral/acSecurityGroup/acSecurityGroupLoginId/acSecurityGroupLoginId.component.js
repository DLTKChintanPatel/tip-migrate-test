// LINT_TAG D66FADCE680FFB892C30DD143CD55B9877B41A6F9B9152DD4CB1255C9A3989B8
'use strict';

import template from './acSecurityGroupLoginId.html-modified.js';
import controller from './acSecurityGroupLoginId.controller';

let acSecurityGroupLoginIdComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupLoginIdComponent;