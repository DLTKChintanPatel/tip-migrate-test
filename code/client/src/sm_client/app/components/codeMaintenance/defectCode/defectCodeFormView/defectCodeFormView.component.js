// LINT_TAG 8A6C93596D2FB4D5AAD905FC629A3B05AFA86307819B3AD57F78B58E87AD8BAE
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
