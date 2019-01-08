// LINT_TAG 5EB428B3AA22059FF4228B30661C2281788868175DDDF0660A7034E322F0813E
'use strict';
import template from './riCriteriaStatus.html!text';
import controller from './riCriteriaStatusState.controller';

let riCriteriaStatusComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCriteriaStatusComponent;