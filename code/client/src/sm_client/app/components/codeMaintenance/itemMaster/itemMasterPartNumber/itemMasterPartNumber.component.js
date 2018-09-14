// LINT_TAG 57E77EC944E85259E155AF687C78BF7294BF018952AD3A33C7277D0DB8510687
'use strict';
import template from './itemMasterPartNumber.html!text';
import controller from './itemMasterPartNumber.controller';

let itemMasterPartNumberComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterPartNumberComponent;
