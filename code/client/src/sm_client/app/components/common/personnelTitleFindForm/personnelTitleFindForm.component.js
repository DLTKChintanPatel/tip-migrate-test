// LINT_TAG 25CE593A33E591938403074F41B37DE1F836A18EDFFA82FB76FA890A5E77936A
'use strict';
import template from './personnelTitleFindForm.html!text';
import controller from './personnelTitleFindForm.controller';

let personnelTitleFindFormComponent = function(){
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

export default personnelTitleFindFormComponent;