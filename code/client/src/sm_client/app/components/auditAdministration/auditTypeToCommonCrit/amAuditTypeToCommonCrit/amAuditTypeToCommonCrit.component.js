'use strict';
import template from './amAuditTypeToCommonCrit.html!text';
import controller from './amAuditTypeToCommonCrit.controller';

let amAuditTypeToCommonCritComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amAuditTypeToCommonCritComponent;