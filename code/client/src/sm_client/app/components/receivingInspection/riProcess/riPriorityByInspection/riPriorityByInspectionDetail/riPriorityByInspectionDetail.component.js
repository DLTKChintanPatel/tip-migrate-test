// LINT_TAG 26BCDCFF15D0C25F83904C2CF3B02805F047D95E96E8D13B35495051094E9836
'use strict';
import template from './riPriorityByInspectionDetail.html-modified.js';
import controller from './riPriorityByInspectionDetail.controller';

let riPriorityByInspectionDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByInspectionDetailComponent;
