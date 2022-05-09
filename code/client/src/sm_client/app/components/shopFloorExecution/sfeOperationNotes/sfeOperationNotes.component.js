'use strict';
import template from './sfeOperationNotes.html';
import controller from './sfeOperationNotes.controller';

let sfeOperationNotesComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeOperationNotesComponent;
