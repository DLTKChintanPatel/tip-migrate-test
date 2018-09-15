// LINT_TAG DE16C2F6541FDF8E57E75ECC3A5F084A968DE8E7D925F2D91838E506F767300F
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
