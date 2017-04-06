'use strict';
import template from './ncDispositionManager.html!text';
import controller from './ncDispositionManager.controller';
import './ncDispositionManager.css!';

let ncDispositionManagerComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncDispositionManagerComponent;
