import Types "types/marketplace";
import MarketplaceMixin "mixins/marketplace-api";
import List "mo:core/List";
import Map "mo:core/Map";

actor {
  let projects = List.empty<Types.Project>();
  let orders = List.empty<Types.Order>();
  let sessions = List.empty<Types.Session>();
  let userProfiles = Map.empty<Types.UserId, Types.UserProfile>();
  var nextOrderId : Nat = 0;
  var nextSessionId : Nat = 0;

  include MarketplaceMixin(projects, orders, sessions, userProfiles, nextOrderId, nextSessionId);
};
