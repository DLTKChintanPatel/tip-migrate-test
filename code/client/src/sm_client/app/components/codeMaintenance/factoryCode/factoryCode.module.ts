import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FactoryCodeQueryModule } from './factoryCodeQuery/factoryCodeQuery.module';

@NgModule({
    imports: [
        BrowserModule,
        FactoryCodeQueryModule,
    ],
    entryComponents: [],
})

class FactoryCodeModule { }

export { FactoryCodeModule };