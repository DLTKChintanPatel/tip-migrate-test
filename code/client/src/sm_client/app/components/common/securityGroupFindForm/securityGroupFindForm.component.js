// LINT_TAG 9F0DA88FA5C7692CBDB27438DFDF0923439F820087CBBC39826032A7C8E72CE6
'use strict';
import template from './securityGroupFindForm.html-modified.js';
import controller from './securityGroupFindForm.controller';

let securityGroupFindFormComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default securityGroupFindFormComponent;