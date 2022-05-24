// LINT_TAG FD2E3457C574020D0BB7FF5A017E4ED71A26B9FD239DA209EABD2BE8B6134485
'use strict';
import template from './supplierRatingModule.html-modified.js';
import controller from './supplierRatingModule.controller';

let supplierRatingModuleComponent = function(){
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

export default supplierRatingModuleComponent;
