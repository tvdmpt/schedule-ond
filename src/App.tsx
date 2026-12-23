
    
  
                    a.days[wishDay].from.localeCompare(
                      b.days[wishDay].from
                    )
                  )
                  .map((w) => {
                    const day = w.days[wishDay];

                    return (
                      <tr key={`${w.employee_id}-${w.week_start}`}>
                        <td style={{
                          padding: "12px 6px",
                          borderTop: "1px solid #ffffff18"
                        }}>
                          {w.surname} {w.first_name}
                        </td>

                        <td style={{
                          padding: "12px 6px",
                          borderTop: "1px solid #ffffff18",
                          whiteSpace: "nowrap"
                        }}>
                          {day.from}–{day.to}
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>

            {wishes.filter((w) => {
              const day = w.days?.[wishDay];
              return day && !day.off && day.from && day.to;
            }).length === 0 && (
              <p className="muted">
                На этот день нет доступных сотрудников.
              </p>
            )}
          </section>
        </>
      )}
    </main>
  );
}
