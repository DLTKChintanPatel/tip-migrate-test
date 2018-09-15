// LINT_TAG D5169547D9572B153E80EBA9CE23A754186AFC2D2C047DCA3A346195CD7F2DB6
'use strict';
import template from './defectCodeQuery.html!text';
import controller from './defectCodeQuery.controller';

let defectCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectCodeQueryComponent;
