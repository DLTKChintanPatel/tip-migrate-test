// LINT_TAG 3CBF18A0B57B3EB4771AAEC39BEDF7DDFF119FECE4BE30C0ADA24CA9E77AE36F
'use strict';
import template from './securityGroupFindForm.html!text';
import controller from './securityGroupFindForm.controller';

let securityGroupFindFormComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default securityGroupFindFormComponent;