// Shared by the browser push dispatcher and the in-app notification feed.
export const activePaperAlertSession = `
  select (c.trade_date + c.regular_open_time) at time zone 'Asia/Kolkata' as opens_at,
         (c.trade_date + c.regular_close_trigger_time) at time zone 'Asia/Kolkata' as closes_at
  from market_status.exchange_session_calendar c
  cross join (select statement_timestamp() at time zone 'Asia/Kolkata' as local_now) clock
  where c.trade_date=clock.local_now::date and c.is_trading_day
    and c.regular_open_time<c.regular_close_trigger_time
    and clock.local_now::time>=c.regular_open_time
    and clock.local_now::time<c.regular_close_trigger_time
`;
