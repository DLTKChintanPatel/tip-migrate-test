// LINT_TAG D59E28ED9BE5D5DFC0FAC3E50FC1F6620CC20BFCF1421C2EE190E52BD64BF8DA
// Have to import angular first before angular-mocks
// https://github.com/Workiva/karma-jspm/issues/23
'use strict';
import angular from 'angular';
import 'angular-mocks';
import AmTypeCATypeRelationModule from './amTypeCATypeRelation'
import AmTypeCATypeRelationController from './amTypeCATypeRelation.controller';
import AmTypeCATypeRelationComponent from './amTypeCATypeRelation.component';
import AmTypeCATypeRelationTemplate from './amTypeCATypeRelation.html!text';

describe('AmTypeCATypeRelation', ()=>{
	let $rootScope,
	makeController;

	beforeEach(angular.mock.module(AmTypeCATypeRelationModule.name));
	beforeEach(angular.mock.inject((_$rootScope_)=>{
		$rootScope = _$rootScope_;
		makeController = ()=>{
			return new AmTypeCATypeRelationController();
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
			expect(AmTypeCATypeRelationTemplate).to.match(/{{\s?vm\.name\s?}}/g);
		});
	});


	describe('Component', ()=>{
			// test the component/directive itself
			let component = AmTypeCATypeRelationComponent();

			it('should use the right template',()=>{
				expect(component.template).to.equal(AmTypeCATypeRelationTemplate);
			});

			it('should use controllerAs', ()=>{
				expect(component).to.have.property('controllerAs');
			});

			it('should use the right controller', ()=>{
				expect(component.controller).to.equal(AmTypeCATypeRelationController);
			});
	});
});






