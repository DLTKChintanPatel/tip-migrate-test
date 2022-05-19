// Have to import angular first before angular-mocks
// https://github.com/Workiva/karma-jspm/issues/23
'use strict';
import angular from 'angular';
import 'angular-mocks';
import correctiveAction from './correctiveAction'
import CorrectiveActionController from './correctiveAction.controller';
import CorrectiveActionComponent from './correctiveAction.component';
import CorrectiveActionTemplate from './correctiveAction.html-modified.js';

describe('correctiveAction', ()=>{
	let $rootScope,
	makeController;

	beforeEach(angular.mock.module(correctiveAction.name));
	beforeEach(angular.mock.inject((_$rootScope_)=>{
		$rootScope = _$rootScope_;
		makeController = ()=>{
			return new CorrectiveActionController();
		};
	}));

	describe('Module', ()=>{
		// test things about the component module
		// checking to see if it registers certain things and what not
		// test for best practices with naming too
		// test for routing
	});

	describe('Controller', ()=>{
		// test your controller here

		it('should have a name property [REMOVE]', ()=>{ // erase me if you remove this.name from the controller
			let controller = makeController();

			expect(controller).to.have.property('name');
		});
	});

	describe('Template', ()=>{
		// test the template
		// use Regexes to test that you are using the right bindings {{  }}

		it('should have name in template [REMOVE]', ()=>{
			expect(CorrectiveActionTemplate).to.match(/{{\s?vm\.name\s?}}/g);
		});
	});


	describe('Component', ()=>{
			// test the component/directive itself
			let component = CorrectiveActionComponent();

			it('should use the right template',()=>{
				expect(component.template).to.equal(CorrectiveActionTemplate);
			});

			it('should use controllerAs', ()=>{
				expect(component).to.have.property('controllerAs');
			});

			it('should use the right controller', ()=>{
				expect(component.controller).to.equal(CorrectiveActionController);
			});
	});
});

