// LINT_TAG E7AAB0DA34A8A6522CAACCE9ED3D91928D7549CEB18F0BFCB65960F6779EBE1A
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