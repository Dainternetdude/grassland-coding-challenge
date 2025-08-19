import { Component } from '@angular/core';
import {MessagingService} from "../../services/messaging.service";
import {TextMessage} from "../../models/text-message";
import {ImageMessage} from "../../models/image-message";
import {Observable} from "rxjs";
import {TextMessageComponent} from "../text-message/text-message.component";
import {Message, MessageType} from "../../models/message";

@Component({
  selector: 'app-messaging',
  templateUrl: './messaging.component.html',
  styleUrls: ['./messaging.component.scss']
})
export class MessagingComponent {

    messages$: Observable<(TextMessage | ImageMessage)[]>

    constructor(private messagingService: MessagingService) {
        this.messages$ = messagingService.messages$
    }

    protected readonly MessageType = MessageType;

    static readonly specialUser = "Anna"
}
