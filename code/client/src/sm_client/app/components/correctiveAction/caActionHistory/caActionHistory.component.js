// LINT_TAG 1277C2257A06A04B74904513B7D3884C24C068CFEDE4D87F74B907097E22E72
'use strict';
import template from './caActionHistory.html-modified.js';
import controller from './caActionHistory.controller';

let caActionHistoryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caActionHistoryComponent;