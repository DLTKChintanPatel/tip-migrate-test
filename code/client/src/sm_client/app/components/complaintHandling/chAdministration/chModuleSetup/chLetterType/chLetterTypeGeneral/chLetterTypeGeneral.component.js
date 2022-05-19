// LINT_TAG 250269BB30BD6E37DB86C5D13C5728A7C7C33DF7833379180E85074C7E3DC310
'use strict';
import template from './chLetterTypeGeneral.html-modified.js';
import controller from './chLetterTypeGeneral.controller';

let chLetterTypeGeneralComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chLetterTypeGeneralComponent;
