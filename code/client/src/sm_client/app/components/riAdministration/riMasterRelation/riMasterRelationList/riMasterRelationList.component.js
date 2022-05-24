// LINT_TAG 2884F0E84E22725735755312A9ACB2746D2712791DC58FF535B19E591962661B
'use strict';
import template from './riMasterRelationList.html-modified.js';
import controller from './riMasterRelationList.controller';

let riMasterRelationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riMasterRelationListComponent;
