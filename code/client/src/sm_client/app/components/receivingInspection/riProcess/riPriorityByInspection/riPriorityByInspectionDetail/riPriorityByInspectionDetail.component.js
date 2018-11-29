// LINT_TAG 1E4D6A7E2AB826E7E9F38653A200A6D1FD5EAC8C0ACC096AFE0C8D8CD9EE5523
'use strict';
import template from './riPriorityByInspectionDetail.html!text';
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
