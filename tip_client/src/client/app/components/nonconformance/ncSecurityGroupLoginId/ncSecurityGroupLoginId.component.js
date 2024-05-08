'use strict';

import template from './ncSecurityGroupLoginId.html!text';
import controller from './ncSecurityGroupLoginId.controller';

let ncSecurityGroupLoginIdComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncSecurityGroupLoginIdComponent;
