// LINT_TAG F79490677860EE2D83A9E03B347895404E78B8C86F0DAE700C3B41A49A23F674
'use strict';
import template from './riMaintenanceDateDetail.html!text';
import controller from './riMaintenanceDateDetail.controller';

let riMaintenanceDateDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riMaintenanceDateDetailComponent;
