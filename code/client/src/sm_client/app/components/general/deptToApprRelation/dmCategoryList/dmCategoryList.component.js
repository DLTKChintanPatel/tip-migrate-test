// LINT_TAG C1D51F98B9B3964F461D25F7FC3D0EDE57F811C0BCED7348EB9E6DACC35B09A6
'use strict';
import template from './dmCategoryList.html!text';
import controller from './dmCategoryList.controller';

let dmCategoryListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmCategoryListComponent;
