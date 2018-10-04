// LINT_TAG A84A71CC70A919F5F21A336819D491CA3B8A25576D3D1999CCC9CFE49F5CD1D8
'use strict';
import template from './workShiftFormView.html!text';
import controller from './workShiftFormView.controller';

let workShiftFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workShiftFormViewComponent;
