import {Component, Input} from '@angular/core';
import {Message} from '../../models/message';
import {BaseMessageComponent} from "../base-message/base-message.component";
import {TextMessage} from "../../models/text-message";

@Component({
    selector: 'text-message',
    templateUrl: './text-message.component.html',
    styleUrls: ['./text-message.component.scss']
})
export class TextMessageComponent extends BaseMessageComponent {

  @Input() message: TextMessage;
  user: String = "Anna";

}
