// LINT_TAG B569DD2B284536A5CDC7DBC7261C89F09A45C20210FF423A0C5FC1A43FD3DC10
'use strict';
import template from './standardDispositionQuery.html!text';
import controller from './standardDispositionQuery.controller';

let standardDispositionQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardDispositionQueryComponent;
