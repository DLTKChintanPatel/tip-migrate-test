// LINT_TAG 6FB3CE786D369D47D3634940041AC212F719EB83B3F9BBF182E9F5BE0498667F
'use strict';
import template from './environmentQuery.html-modified.js';
import controller from './environmentQuery.controller';

let environmentQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default environmentQueryComponent;
