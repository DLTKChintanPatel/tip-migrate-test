// LINT_TAG DB44F843262C448CF5931673EDF73831DCDD4E6B49B7612F4330AE92DA5ED269
'use strict';

import template from './acSecurityGroupQuery.html!text';
import controller from './acSecurityGroupQuery.controller';

let acSecurityGroupQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupQueryComponent;