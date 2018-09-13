// LINT_TAG 435E69F45334D2C04A63CC52B2E5828134C58A5D962EC5263A9C246337F9F87
'use strict';
import template from './defectCodeFormView.html!text';
import controller from './defectCodeFormView.controller';

let defectCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectCodeFormViewComponent;
