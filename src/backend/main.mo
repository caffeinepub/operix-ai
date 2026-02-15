import Time "mo:core/Time";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Map "mo:core/Map";

actor {
  type WaitlistEntry = {
    name : Text;
    email : Text;
    createdAt : Time.Time;
  };

  module WaitlistEntry {
    public func compareByEmail(entry1 : WaitlistEntry, entry2 : WaitlistEntry) : Order.Order {
      Text.compare(entry1.email, entry2.email);
    };
  };

  type WaitlistEntryError = {
    #duplicateEmail;
    #internalError;
  };

  type WaitlistEntrySuccess = {
    #success : WaitlistEntry;
    #error : WaitlistEntryError;
  };

  let entries = Map.empty<Text, WaitlistEntry>();

  public shared ({ caller }) func submitWaitlistEntry(name : Text, email : Text) : async WaitlistEntrySuccess {
    let normalizedEmail = email.toLower();
    let entry : WaitlistEntry = {
      name;
      email = normalizedEmail;
      createdAt = Time.now();
    };

    switch (entries.get(normalizedEmail)) {
      case (?_) { #error(#duplicateEmail) };
      case (null) {
        entries.add(normalizedEmail, entry);
        #success(entry);
      };
    };
  };

  public query ({ caller }) func getWaitlistEntryByEmail(email : Text) : async ?WaitlistEntry {
    entries.get(email.toLower());
  };
};
