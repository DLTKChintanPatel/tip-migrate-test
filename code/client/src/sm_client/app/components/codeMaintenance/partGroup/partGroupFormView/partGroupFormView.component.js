// LINT_TAG EFFDFD8EBD5E35FA083BA539ADB86DE6D7C53FA3B0E70EC88AC39C82EE764B68
'use strict';
import template from './partGroupFormView.html!text';
import controller from './partGroupFormView.controller';

let partGroupFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupFormViewComponent;
