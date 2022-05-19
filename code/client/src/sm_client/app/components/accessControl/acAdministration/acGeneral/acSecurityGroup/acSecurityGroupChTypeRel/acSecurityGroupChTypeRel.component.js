// LINT_TAG D843A021BE73678F091D720DF02A9C503FD2480E79F3C90E582E688E7159C4B1
'use strict';

import template from './acSecurityGroupChTypeRel.html-modified.js';
import controller from './acSecurityGroupChTypeRel.controller';

let acSecurityGroupChTypeRelComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupChTypeRelComponent;