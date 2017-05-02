'use strict';

import template from './auditResult.html!text';
import controller from './auditResult.controller';
import './auditResult.css!';

let auditResultComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default auditResultComponent;
