// LINT_TAG E3AD172DD52F5A81110030855718B76509BCEDF9F258D0C0FACD6B734A0EECF1
'use strict';
import template from './inspectionLevelList.html!text';
import controller from './inspectionLevelList.controller';

let inspectionLevelListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default inspectionLevelListComponent;
