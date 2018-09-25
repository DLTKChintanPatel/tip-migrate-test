// LINT_TAG 80BDC5955759C90DAF878BFAD2A2357DB78DE251361E8FC35CCE50A2691522D3
'use strict';
import template from './workOrderTypeFormView.html!text';
import controller from './workOrderTypeFormView.controller';

let workOrderTypeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workOrderTypeFormViewComponent;
