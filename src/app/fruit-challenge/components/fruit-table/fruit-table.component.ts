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
    columnsToDisplay = ['id', 'name', 'genus', 'calories', 'carbs', 'sugar'];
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
        this.dataSource.sortingDataAccessor = (item, property) => {
            switch (property) {
                case 'carbs':   // have to do some special case because it's a sub-property
                                // other sub-properties like sugar would need their own case also
                    return item.nutritions.carbohydrates;
                default:
                    return item[property];
            }
        }; // i really hope there's a b etter way to do this

        this.dataSource.sort = this.sort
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

        this.sort.active = sortingPreference.includes("name") ? "name" : "carbs"
        this.sort.direction = sortingPreference.includes("asc") ? "asc" : "desc"
        // prolly a bit slow to use string parsing
        // might be best to use constants wrapped in an ordered pair if you want the best performance
        // (SORT_COLUMN_CARBOHYDRATES, SORT_DIRECTION_ASCENDING)
        // then use a switch case

        this.sort.sortChange.emit({active: this.sort.active, direction: this.sort.direction})
    }
}
