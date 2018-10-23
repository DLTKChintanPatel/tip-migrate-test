// LINT_TAG 19F741CA5DA81DDEB68BD633E32DE6A79238179D064446ED7F77E5C37F0FF4BB
'use strict';
import template from './commodityCode.html!text';
import controller from './commodityCode.controller';

let commodityCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityCodeComponent;
