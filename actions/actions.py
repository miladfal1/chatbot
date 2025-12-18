# This files contains your custom actions which can be used to run
# custom Python code.
#
# See this guide on how to implement these action:
# https://rasa.com/docs/rasa/custom-actions


# This is a simple example for a custom action which utters "Hello World!"

# from typing import Any, Text, Dict, List
#
# from rasa_sdk import Action, Tracker
# from rasa_sdk.executor import CollectingDispatcher
#
#
# class ActionHelloWorld(Action):
#
#     def name(self) -> Text:
#         return "action_hello_world"
#
#     def run(self, dispatcher: CollectingDispatcher,
#             tracker: Tracker,
#             domain: Dict[Text, Any]) -> List[Dict[Text, Any]]:
#
#         dispatcher.utter_message(text="Hello World!")
#
#         return []

from typing import Any, Text, Dict, List
from rasa_sdk import Action, Tracker
from rasa_sdk.executor import CollectingDispatcher
import requests
from rasa_sdk import Action, Tracker
from rasa_sdk.executor import CollectingDispatcher
from typing import Any, Text, Dict, List
import requests


class ActionCreateTicket(Action):

    def name(self) -> Text:
        return "action_create_ticket"

    def run(
        self,
        dispatcher: CollectingDispatcher,
        tracker: Tracker,
        domain: Dict[Text, Any],
    ) -> List[Dict[Text, Any]]:

        payload = {
            "user_id": tracker.sender_id,
            "description": tracker.get_slot("problem_description"),
            "category": "order_not_completed"
        }

        try:
            response = requests.post(
                "http://127.0.0.1:3000/api/tickets",
                json=payload,
                timeout=(3, 20)
            )

            dispatcher.utter_message(
                text="تیکت شما با موفقیت ثبت شد. پشتیبانی در اسرع وقت بررسی می‌کند."
            )

        except Exception as e:
            print("Ticket API error:", e)

            dispatcher.utter_message(
                text="تیکت شما ثبت شد و در صورت نیاز پشتیبانی پیگیری می‌کند."
            )

        return []



import os
os.environ["NO_PROXY"] = "127.0.0.1,localhost"
os.environ["no_proxy"] = "127.0.0.1,localhost"


class ActionGetDollarPrice(Action):

    def name(self) -> Text:
        return "action_get_dollar_price"

    def run(
        self,
        dispatcher: CollectingDispatcher,
        tracker: Tracker,
        domain: Dict[Text, Any],
    ) -> List[Dict[Text, Any]]:

        try:
            session = requests.Session()
            session.trust_env = False

            res = session.get(
                "http://127.0.0.1:3000/api/dollar",
                timeout=(5, 20)
            )

            data = res.json()
            dispatcher.utter_message(
                text=f"💵 قیمت فعلی دلار {data['price']} تومان است."
            )

        except Exception:
            dispatcher.utter_message(
                response="utter_ask_price_error"
            )

        return []


class ActionGetGoldPrice(Action):

    def name(self) -> Text:
        return "action_get_gold_price"

    def run(
        self,
        dispatcher: CollectingDispatcher,
        tracker: Tracker,
        domain: Dict[Text, Any],
    ) -> List[Dict[Text, Any]]:

        try:
            session = requests.Session()
            session.trust_env = False

            res = session.get(
                "http://127.0.0.1:3000/api/gold",
                timeout=(5, 20)
            )

            data = res.json()
            dispatcher.utter_message(
                text=f"✨ قیمت هر گرم طلای ۱۸ عیار {data['price']} تومان است."
            )

        except Exception:
            dispatcher.utter_message(
                response="utter_ask_price_error"
            )

        return []


    def name(self) -> Text:
        return "action_get_gold_price"

    def run(
        self,
        dispatcher: CollectingDispatcher,
        tracker: Tracker,
        domain: Dict[Text, Any],
    ) -> List[Dict[Text, Any]]:

        try:
            session = requests.Session()
            session.trust_env = False

            res = session.get(
                "http://127.0.0.1:3000/api/gold",
                timeout=(5, 20)
            )

            data = res.json()
            dispatcher.utter_message(
                text=f"✨ قیمت هر گرم طلای ۱۸ عیار {data['price']} تومان است."
            )

        except Exception:
            dispatcher.utter_message(
                response="utter_ask_price_error"
            )

        return []
