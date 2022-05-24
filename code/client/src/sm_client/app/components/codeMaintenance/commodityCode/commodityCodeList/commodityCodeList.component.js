// LINT_TAG 5F92D24A239F7FECFE4EA4E5F1C3ACDA29A2DB6F67594FBFBCD6798753CE0523
'use strict';
import template from './commodityCodeList.html-modified.js';
import controller from './commodityCodeList.controller';

let commodityCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityCodeListComponent;
