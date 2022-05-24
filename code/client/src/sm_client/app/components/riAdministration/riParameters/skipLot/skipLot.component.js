// LINT_TAG FC6BD8951451AE690B1879F073AF595650113170DA7F3052F3D49EE72302D485
'use strict';
import template from './skipLot.html-modified.js';
import controller from './skipLot.controller';

let skipLotComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default skipLotComponent;
