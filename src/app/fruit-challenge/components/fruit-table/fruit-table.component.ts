import {AfterViewInit, Component, OnInit, ViewChild} from '@angular/core';
import {FruitTableViewModel} from './fruit-table-view-model';
import {MatTableDataSource} from "@angular/material/table";
import {Fruit} from "../../models/fruit";
import {MatSort} from "@angular/material/sort";
import {MatSelectChange} from "@angular/material/select";

@Component({
    selector: 'app-fruit-table',
    templateUrl: './fruit-table.component.html',
    styleUrls: ['./fruit-table.component.scss'],
    providers: [FruitTableViewModel]
})
export class FruitTableComponent implements OnInit, AfterViewInit {
    columnsToDisplay = ['id', 'name', 'genus', 'calories', 'carbohydrates', 'sugar'];
    @ViewChild(MatSort) sort!: MatSort
    // i want to use an MatTableDataSource because it has more flexible built-in filtering and sorting options
    dataSource: MatTableDataSource<Fruit>

    constructor(public viewModel: FruitTableViewModel) {
        this.dataSource = new MatTableDataSource(viewModel.fruitData$.value)
    }

    ngOnInit(): void {
        // subscribe to the behavioursubject in case it ever changes
        // (if we want to refresh the data from the api regularly or with a button or somethnig)
        this.viewModel.fruitData$.subscribe(updatedFruitData => {
            this.dataSource.data = updatedFruitData
        })
    }

    ngAfterViewInit(): void {
        this.dataSource.sortingDataAccessor = this.getFruitProperty

        this.dataSource.sort = this.sort
    }

    // in hindsight this is a really shitty way of doing this but i don't know typescript well en-
    // ough to know the right way of accessing nested properties in a struct
    getFruitProperty(fruit: Fruit, property: string): any {
        switch (property) {
            case 'calories':
                return fruit.nutritions.calories;
            case 'carbohydrates':
                return fruit.nutritions.carbohydrates;
            case 'fat':
                return fruit.nutritions.fat;
            case 'protein':
                return fruit.nutritions.protein;
            case 'sugar':
                return fruit.nutritions.sugar;
            default:
                return fruit[property];
        }
    }

    /**
     * filters the data source based off the text entered in the input box
     * @param event
     */
    applyFilter(event: Event) {
        const filterValue = (event.target as HTMLInputElement).value
        this.dataSource.filter = filterValue.trim().toLowerCase()
    }

    /**
     * modifies the sort order of the data source based off the selection
     * @param event
     */
    applySortingPreference(event: MatSelectChange) {
        const sortingPreference = event.value.toLowerCase()

        this.sort.active = sortingPreference.includes("name") ? "name" : "carbohydrates"
        this.sort.direction = sortingPreference.includes("asc") ? "asc" : "desc"
        // prolly a bit slow to use string parsing
        // might be best to use constants wrapped in an ordered pair if you want the best performance
        // (SORT_COLUMN_CARBOHYDRATES, SORT_DIRECTION_ASCENDING)
        // then use a switch case

        this.sort.sortChange.emit({active: this.sort.active, direction: this.sort.direction})
    }
}
