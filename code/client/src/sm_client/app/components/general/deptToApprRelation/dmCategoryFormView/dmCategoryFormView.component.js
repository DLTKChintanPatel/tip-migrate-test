// LINT_TAG 2FBBD9B2B5EAE10206DE337DA2D4AF247C5DE1DE09F8CBF768FA3DC424D4326D
'use strict';
import template from './dmCategoryFormView.html!text';
import controller from './dmCategoryFormView.controller';

let dmCategoryFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmCategoryFormViewComponent;
