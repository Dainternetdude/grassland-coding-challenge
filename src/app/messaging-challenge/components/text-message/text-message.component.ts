import {Component, Input} from '@angular/core';
import {BaseMessageComponent} from "../base-message/base-message.component";
import {TextMessage} from "../../models/text-message";
import {MessagingComponent} from "../messaging/messaging.component";

@Component({
    selector: 'text-message',
    templateUrl: './text-message.component.html',
    styleUrls: ['./text-message.component.scss']
})
export class TextMessageComponent extends BaseMessageComponent {

  @Input() message: TextMessage;

  protected readonly MessagingComponent = MessagingComponent;
}
