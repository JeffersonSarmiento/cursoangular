import { Component } from "@angular/core"

@Component({
    templateUrl: './counter.component.html'
    //cambiar el html de componente
})
export class CounterPageComponent{
    counter = 15;
    increase(value: number){
        this.counter += value;
    }
    decrease(value: number){
        this.counter -= value;
    }
    resetCounter(){
        this.counter = 0;
    }
}