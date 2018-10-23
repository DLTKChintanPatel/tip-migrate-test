// LINT_TAG AE4D329F73C4C9F0546C01BD4D6D61C26BCA0AA36E343EAE5964D5AF3800EBD3
'use strict';
import template from './exportLicenseQuery.html!text';
import controller from './exportLicenseQuery.controller';

let exportLicenseQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default exportLicenseQueryComponent;
