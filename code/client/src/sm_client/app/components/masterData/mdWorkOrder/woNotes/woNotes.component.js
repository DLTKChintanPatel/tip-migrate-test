'use strict';
import template from './woNotes.html!text';
import controller from './woNotes.controller';

let woNotesComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default woNotesComponent;
